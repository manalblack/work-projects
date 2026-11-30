import express from 'express'
import { supabase } from '../databaseConnection.js';
import { createTicket } from '../utils/services.js';
import { createBulkTickets } from '../utils/bulkServices.js';


const router = express.Router();


router.get('/all-events', async (req, res) => {
    
    console.log('fetching all events')

    try {
        // Change the table from events to translated events for testing
        const {data, error} = await supabase.from('translated_events').select('*');

        if(error) {
            return res.status(400).json({message: 'error when fetching events'})
        }

        res.status(200).json(data)

    } catch (error) {
        console.log('error when fetching metrics from database', error)
    }
})


// This route is not used at all
router.post('/add-events', async (req, res) => {

    console.log('route hit');
    
    const {title, description, date, time, image, location, totalTickets, vipPrice, regularPrice} = req.body;
    // const {newEvent} = req.body;

    const newEvent  = {
        title: title,
        description: description,
        location: location,
        time: time,
        event_date: date,
        image: image,
        total_tickets: totalTickets,
        vip_price: vipPrice,
        regular_price: regularPrice
    };
    
    try {
        const {data, error} = await supabase.from('translated_events').insert([newEvent]);

        if(error) throw error;
        
        res.status(200).json({message: 'SUCCESS'});

    } catch (error) {
        console.log('error when creating new event', error);
        res.status(400).json({message: 'Operation failed'});
    }
})


// Translated Route testing
router.post('/add-translated-events', async (req, res) => {

    console.log('route hit');
    
    const {
        titleEn, 
        titleAr, 
        descriptionEn, 
        descriptionAr, 
        locationEn, 
        locationAr,
        totalTickets,
        vipPrice,
        regularPrice,
        eventTime,
        eventDate,
        coverImage,
    } = req.body;
    // const {newEvent} = req.body;

    // const newEvent  = {
    //     title: title,
    //     description: description,
    //     location: location,
    //     time: time,
    //     event_date: date,
    //     image: image,
    //     total_tickets: totalTickets,
    //     vip_price: vipPrice,
    //     regular_price: regularPrice
    // };

    const newEventRecord = {
      title: {
        en: titleEn,
        ar: titleAr
      },
      description: {
        en: descriptionEn || '',
        ar: descriptionAr || ''
      },
      location: {
        en: locationEn || '',
        ar: locationAr || ''
      },
      event_date: eventDate,
      event_time: eventTime,
      total_tickets: Number(totalTickets) || 0,
      vip_price: Number(vipPrice) || 0,
      regular_price: Number(regularPrice) || 0,
      cover_image: coverImage
    };
    
    try {
        // Using translated events table for testing at the moment, if it works, keep the table as the main one for production
        const {data, error} = await supabase.from('translated_events').insert([newEventRecord])
        if(error) throw error;
        
        res.status(200).json({message: 'SUCCESS'});

    } catch (error) {
        console.log('error when creating new event', error);
        res.status(400).json({message: 'Operation failed'});
    }
})


router.get('/find-ticket', async (req, res) => {
    const {query} = req.query;
    console.log('route hit')

    try {
        const {data, error} = await supabase.from('tickets').select('*').or(`customer_name.ilike.%${query}%, customer_email.ilike.%${query}%`);

        if (error) {
            console.log(error);
            
            return res.status(500).json({error: error.message});
        }

        res.json(data)
    } catch (error) {
        
    }
})

router.post('/create-ticket', async (req, res) => {
    
    const {ticketInfo} = req.body;
    console.log(ticketInfo);
    
    const eventId = ticketInfo.eventId

    const {data, error} = await supabase.from('translated_events').select('*').eq('id', eventId);

    if(error){
        console.log('error when admin tries to create a ticket: ', error);
    }

    try {
        const pdfFileLink = await createTicket({
        ticketInfo: ticketInfo,
        eventData: data[0]
        });

        res.status(200).json(pdfFileLink)
    } catch (error) {
        
    }

    console.log(ticketInfo.eventId);
    
});


// Create bulk tickets route/ multiple tickets at once
router.post('/create-bulk-tickets', async (req, res) => {

    console.log('bulk route hit');
    

  try {
    const { bulkInfo } = req.body;

    console.log('bulk info', bulkInfo);
    

    // 1. Validation
    // if (!bulkInfo || !bulkInfo.eventId || !bulkInfo.groupName) {
    //   return res.status(400).json({
    //     success: false,
    //     message: 'Missing required fields: eventId and groupName are required.'
    //   });
    // }

    const quantity = parseInt(bulkInfo.quantity, 10);
    if (isNaN(quantity) || quantity < 1 || quantity > 100) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a valid number between 1 and 100.'
      });
    }

    // 2. Fetch event data directly in the route (ensures accurate event details)
    const { data: eventData, error: eventError } = await supabase
      .from('translated_events')
      .select('*')
      .eq('id', bulkInfo.eventId)
      .single();

      if (eventError) {
        console.log(eventError);
        
      }

    if (eventError || !eventData) {
      return res.status(404).json({
        success: false,
        message: 'Selected event could not be found.'
      });
    }

    // 3. Call service to process bulk ticket PDFs and DB entries
    const tickets = await createBulkTickets({
      eventData,
      bulkInfo
    });

    // 4. Return generated list for client-side preview/downloads
    return res.status(201).json({
      success: true,
      message: `${tickets.length} tickets created successfully.`,
      tickets // Array of { name, pdfUrl }
    });

  } catch (error) {
    console.error('Error generating bulk tickets:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to generate bulk tickets.',
      error: error.message
    });
  }
});



router.get('/scanned-tickets/:eventId', async (req, res) => {
    // event id
    const {eventId} = req.params;
    console.log(eventId);
    console.log('route hit');

    
   
    try {
        const { data, error } = await supabase
            .from('tickets')
            .select('*') // Or specify columns: 'id, holder_name, scanned_at'
            .eq('event_id', eventId)
            .eq('is_scanned', true); // Filters for only the scanned ones


            console.log(data);
            if(error) {
                console.log('error when trying to fetch scanned tickets', error);
                
            }
            
            res.status(200).json({message: 'fetch ok', ticketsData: data});

    } catch (error) {
        
    }

})

router.get('/retrieve-event/:id', async (req, res) => {
    console.log('route hit');
    
    const {id} = req.params;
    console.log(id);

    try {

        // change to translated events table to test
       const {data, error} = await supabase.from('translated_events').select('*').eq('id', id);

        if(error) {
            console.log('error when admin tries to fetch event for editing: ', error);
        };

        console.log(data);
        
        res.status(200).json(data[0]);

    } catch (error) {
        console.log('error when trying to fetch event for editing');
        res.status(500).json({message: 'error when fetching event for editing'})
    };

});

router.patch('/edit-event/:eventId', async (req, res) => {

    console.log('editing route hit');

    const {eventId} = req.params;
    
    const {updatedEvent} = req.body;

    console.log(eventId);

    console.log(updatedEvent);
    
    
   try {

        // changing the table to translated events, for developments 
        const { data, error } = await supabase
        .from('translated_events')
        .update([updatedEvent])
        .eq('id', eventId)      // Critical: Only update the row matching this ID
        .select();       // Returns the updated record

        if (error) throw error;
        console.log(data);
        

        res.status(200).json(data);
    
   } catch (error) {
    res.status(500).json({ error: error.message });
    
   }

})

router.delete('/delete-event/:eventId', async (req, res) => {

    const {eventId} = req.params;
    console.log('Deleting route hit', eventId);
    try {
        // get the image first, to know which row to delete from the bucket
        const { data: event } = await supabase
        .from('translated_events')
        .select('cover_image')
        .eq('id', eventId)
        .single();

        console.log('after trying to delete event', event);
        

        // delete the event from the table
        const { error: dbError } = await supabase
        .from('translated_events')
        .delete()
        .eq('id', eventId);

        if (dbError) throw dbError;

        // delete the image from the bucket 
        if (event?.cover_image) {
            const fileName = event.cover_image.split('/').pop(); // Extracts filename from URL
            console.log(fileName);
            await supabase.storage
            .from('events_images')
            .remove([fileName]);

        }

        res.status(200).json({message: 'Deleted'});


    } catch (error) {
        console.log('Error when trying to delete event from database', error);
        
    }

    

})


// Rebuild endpoints 

router.get('/all-tours', async (req, res) => {

    console.log('fetching all tours')

    try {
        // Change the table from events to translated events for testing
        const {data, error} = await supabase.from('tours').select('*');

        if(error) {
            return res.status(400).json({message: 'error when fetching tours'})
        }

        console.log('tours data fetched:', data);

        res.status(200).json(data)

    } catch (error) {
        console.log('error when fetching tours from database', error)
    }

})

router.get('/retrieve-tour/:id', async (req, res) => {
    console.log('route hit');
    
    const {id} = req.params;
    console.log(id);

    try {

        // change to translated events table to test
       const {data, error} = await supabase.from('tours').select('*').eq('id', id);

        if(error) {
            console.log('error when admin tries to fetch event for editing: ', error);
        };

        console.log(data);
        
        res.status(200).json(data[0]);

    } catch (error) {
        console.log('error when trying to fetch event for editing');
        res.status(500).json({message: 'error when fetching event for editing'})
    };

});

router.post('/add-tour', async (req, res) => {

    // this endpoint is to add tours to the database.

    console.log('Add tour route hit');

    try{

        const {newTour} = req.body;

        console.log('New tour data:', newTour);

        const tour = {
            title: {
                en: newTour.titleEn,
                ar: newTour.titleAr
            },
            description: {
                en: newTour.descriptionEn,
                ar: newTour.descriptionAr
            },
            location: {
                en: newTour.locationEn,
                ar: newTour.locationAr
            },
            cover_image: newTour.coverImage,
            gallery_images: newTour.carouselImages,
            inclusions: newTour.inclusions || [],
            start_date: newTour.startDate,
            end_date: newTour.endDate,
            duration_days: newTour.durationDays,
            early_birds: {
                ngn: newTour.earlyBirdsNgn,
                sar: newTour.earlyBirdsSar
            },
            late_booking: {
                ngn: newTour.lateBookingNgn,
                sar: newTour.lateBookingSar
            },
            family_couples: {
                ngn: newTour.familyCouplesNgn,
                sar: newTour.familyCouplesSar
            }, 
            individual_room: {
                ngn: newTour.privateRoomNgn,
                sar: newTour.privateRoomSar,
            },
            // early_birds: newTour.earlyBirds,
            // late_booking: newTour.lateBooking,
            // family_couples: newTour.familyCouples,
            // individual_room: newTour.privateRoom,
        };



        console.log('Tour to be added:', tour);

        const {data, error} = await supabase.from('tours').insert([tour])

        if(error) throw error;

        
        res.status(200).json({message: 'SUCCESS'});


    } catch (error) { 
        console.error('Error adding tour:', error);
        res.status(500).json({ error: error.message }); 
    }

});

router.patch('/edit-tour/:tourId', async (req, res) => {

    console.log('editing route hit');

    const {tourId} = req.params;
    
    const {updatedEvent} = req.body;

    console.log(tourId);

    console.log(updatedEvent);
    
    
   try {

        // changing the table to translated events, for developments 
        const { data, error } = await supabase
        .from('tours')
        .update([updatedEvent])
        .eq('id', tourId)      // Critical: Only update the row matching this ID
        .select();       // Returns the updated record

        if (error) throw error;
        console.log(data);
        

        res.status(200).json(data);
    
   } catch (error) {
    res.status(500).json({ error: error.message });
    
   }

});

router.delete('/delete-tour/:tourId', async (req, res) => {

    const {tourId} = req.params;

    console.log(tourId);

    try {
        // get the image first, to know which row to delete from the bucket
        const { data: tour } = await supabase
        .from('tours')
        .select('cover_image, gallery_images')
        .eq('id', tourId)
        .single();

        console.log('tour images: ', tour);
        

        // delete the event from the table
        const { error: dbError } = await supabase
        .from('tours')
        .delete()
        .eq('id', tourId);

        if (dbError) throw dbError;

        // delete the image from the bucket 


        // if (tour?.cover_image || tour?.gallery_images) {
        //     const fileName = tour.cover_image.split('/').pop(); // Extracts filename from URL
        //     console.log(fileName);
        //     await supabase.storage
        //     .from('tours_images')
        //     .remove([fileName]);
        // }

        const filesToDelete = [];

        // Add cover image filename if it exists
        if (tour?.cover_image) {
            const coverFileName = decodeURIComponent(tour.cover_image.split('/').pop());
            if (coverFileName) {
                filesToDelete.push(coverFileName);
            };
        };

        // Add gallery image filenames ONLY if gallery_images exists and has items
        if (Array.isArray(tour?.gallery_images) && tour.gallery_images.length > 0) {
        tour.gallery_images.forEach((url) => {
            if (typeof url === 'string' && url.trim() !== '') {
            const galleryFileName = decodeURIComponent(url.split('/').pop());
            if (galleryFileName) {
                filesToDelete.push(galleryFileName);
            }
            }
        });
        }

        // 3. Delete all collected files in a single storage request (skipped if empty)
        if (filesToDelete.length > 0) {
        console.log('Deleting files from bucket:', filesToDelete);

        const { error: storageError } = await supabase.storage
            .from('tours_images')
            .remove(filesToDelete);

        if (storageError) {
            console.error('Storage deletion error:', storageError);
        }
        }


        res.status(200).json({message: 'Deleted'});


    } catch (error) {
        
    }

    

});



router.get('/founder', async (req, res) => {

    console.log('fetching founder info')

    try {
        // Change the table from events to translated events for testing
        const {data, error} = await supabase.from('founder_profiles').select('*');

        if(error) {
            return res.status(400).json({message: 'error when fetching founder info'});
        };

        console.log('Fetched Founder Data:', data);

        res.status(200).json(data);

    } catch (error) {
        console.log('error when fetching tours from database', error)
    }
})

router.patch('/update-founder/:userId', async (req, res) => {

    const {userId} = req.params;

    const {payload} = req.body;

    
    console.log('payload from frontend: ', payload);

    console.log(userId);
    
    try {

        // changing the table to translated events, for developments 
        const { data, error } = await supabase
        .from('founder_profiles')
        .update(payload)   
        .eq('founder_id', userId)
        .select();      

        if (error) throw error;

        console.log(data);
        

        res.status(200).json(data);
    
    } catch (error) {
        res.status(500).json({ error: error.message });
    
    }

});

/*      
    TODO:
 Create new routes to add tours and edit them
1- each input needs to have bilingual, inputs
2- you need to create a function to minimize image size before downloading to database


*/

export default router;