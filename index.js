const { time } = require('console');
const express = require('express');
const path = require('path')
const port = 3310;

const app = express();

//maps the public folder to "/"
app.use(express.static(path.join(__dirname,'public')))
//using the pug installed
app.set('view engine', 'pug');
//setting up the pug
app.set('views', path.join(__dirname, 'views'));

//say the users of the app are in a different timezone from the server
function getCurrentHourInTimezone(timezone) {
    //format the hour based on the specifies timezone('Africa/Lagos')
    //return the hour in 24-hour format.
    return parseInt(new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        hourCycle: 'h23',
        timeZone: timezone        
    }).format(new Date()), 10);
}

//also to get the current day in the time zone
function getCurrentDayInTimezone(timezone){
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        timeZone: timezone
    }).format(new Date());
}

//middleware
function checkBusinessHours(req, res, next) {
    //logic for the page
    //target time zone is 'Africa/Lagos'
    const timezone = 'Africa/Lagos'
    const dayOfWeek = getCurrentDayInTimezone(timezone)
    

    const currentHour = getCurrentHourInTimezone(timezone)
    // console.log(currentHour)

    //constraints
    const startHour = 9;
    const endHour = 17;
    
    //conditional statements
    if (dayOfWeek === "Sun" || dayOfWeek === "Sat") {
        return res.send("Sorry, Weekend is for enjoyment")
    }

    if (currentHour < startHour || currentHour >= endHour) {
        return res.send("Sorry, our business hours are from 9:00 AM to 5:00 PM (Africa/Lagos Timezone).")
    }

    next()
}

//hompe page for the website
app.get("/", checkBusinessHours, (req, res) => {

    res.render('index', {
        title: 'Home',
        message: 'welcome to the web app'
    })
})

app.get("/service", checkBusinessHours, (req, res) => {
    res.render('service', {
        title: 'Service Page',
        message: 'welcome to service page'
    })
})

app.listen(port, () => console.log(`Listening on port ${port}` ))