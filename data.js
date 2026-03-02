var stops = [
    "Central Station",
    "City Hall",
    "Market Square",
    "University Gate",
    "Hospital Junction",
    "Tech Park",
    "Old Fort",
    "River Bridge",
    "Sports Complex",
    "Airport Road",
    "Industrial Area",
    "North Gate",
    "South Terminal",
    "East Crossing",
    "West End",
    "Civic Centre",
    "Lake View",
    "Heritage Road",
    "Bus Depot",
    "New Township"
];

var routes = {
    "Route 1": ["Central Station", "City Hall", "Market Square", "University Gate", "Hospital Junction", "Tech Park"],
    "Route 2": ["Central Station", "Old Fort", "River Bridge", "Sports Complex", "Airport Road"],
    "Route 3": ["Market Square", "Civic Centre", "Lake View", "Heritage Road", "Bus Depot", "New Township"],
    "Route 4": ["City Hall", "Industrial Area", "North Gate", "Bus Depot", "New Township"],
    "Route 5": ["South Terminal", "East Crossing", "West End", "Civic Centre", "Central Station"],
    "Route 6": ["Hospital Junction", "Tech Park", "Airport Road", "Industrial Area", "North Gate"],
    "Route 7": ["University Gate", "Old Fort", "River Bridge", "Lake View", "West End"],
    "Route 8": ["South Terminal", "Market Square", "Heritage Road", "Sports Complex", "Tech Park", "Bus Depot"],
    "Route 9": ["North Gate", "City Hall", "Central Station", "East Crossing", "South Terminal"],
    "Route 10": ["New Township", "Civic Centre", "Hospital Junction", "River Bridge", "Airport Road", "Central Station"]
};

var schedule = {
    "Route 1": [
        {trip: "Trip 1", times: ["06:00","06:08","06:16","06:24","06:32","06:40"]},
        {trip: "Trip 2", times: ["10:00","10:08","10:16","10:24","10:32","10:40"]},
        {trip: "Trip 3", times: ["14:00","14:08","14:16","14:24","14:32","14:40"]},
        {trip: "Trip 4", times: ["18:00","18:08","18:16","18:24","18:32","18:40"]}
    ],
    "Route 2": [
        {trip: "Trip 1", times: ["06:05","06:13","06:21","06:29","06:37"]},
        {trip: "Trip 2", times: ["10:05","10:13","10:21","10:29","10:37"]},
        {trip: "Trip 3", times: ["14:05","14:13","14:21","14:29","14:37"]},
        {trip: "Trip 4", times: ["18:05","18:13","18:21","18:29","18:37"]}
    ],
    "Route 3": [
        {trip: "Trip 1", times: ["06:10","06:18","06:26","06:34","06:42","06:50"]},
        {trip: "Trip 2", times: ["10:10","10:18","10:26","10:34","10:42","10:50"]},
        {trip: "Trip 3", times: ["14:10","14:18","14:26","14:34","14:42","14:50"]},
        {trip: "Trip 4", times: ["18:10","18:18","18:26","18:34","18:42","18:50"]}
    ],
    "Route 4": [
        {trip: "Trip 1", times: ["06:15","06:23","06:31","06:39","06:47"]},
        {trip: "Trip 2", times: ["10:15","10:23","10:31","10:39","10:47"]},
        {trip: "Trip 3", times: ["14:15","14:23","14:31","14:39","14:47"]},
        {trip: "Trip 4", times: ["18:15","18:23","18:31","18:39","18:47"]}
    ],
    "Route 5": [
        {trip: "Trip 1", times: ["06:20","06:28","06:36","06:44","06:52"]},
        {trip: "Trip 2", times: ["10:20","10:28","10:36","10:44","10:52"]},
        {trip: "Trip 3", times: ["14:20","14:28","14:36","14:44","14:52"]},
        {trip: "Trip 4", times: ["18:20","18:28","18:36","18:44","18:52"]}
    ],
    "Route 6": [
        {trip: "Trip 1", times: ["06:25","06:33","06:41","06:49","06:57"]},
        {trip: "Trip 2", times: ["10:25","10:33","10:41","10:49","10:57"]},
        {trip: "Trip 3", times: ["14:25","14:33","14:41","14:49","14:57"]},
        {trip: "Trip 4", times: ["18:25","18:33","18:41","18:49","18:57"]}
    ],
    "Route 7": [
        {trip: "Trip 1", times: ["06:30","06:38","06:46","06:54","07:02"]},
        {trip: "Trip 2", times: ["10:30","10:38","10:46","10:54","11:02"]},
        {trip: "Trip 3", times: ["14:30","14:38","14:46","14:54","15:02"]},
        {trip: "Trip 4", times: ["18:30","18:38","18:46","18:54","19:02"]}
    ],
    "Route 8": [
        {trip: "Trip 1", times: ["06:35","06:43","06:51","06:59","07:07","07:15"]},
        {trip: "Trip 2", times: ["10:35","10:43","10:51","10:59","11:07","11:15"]},
        {trip: "Trip 3", times: ["14:35","14:43","14:51","14:59","15:07","15:15"]},
        {trip: "Trip 4", times: ["18:35","18:43","18:51","18:59","19:07","19:15"]}
    ],
    "Route 9": [
        {trip: "Trip 1", times: ["06:40","06:48","06:56","07:04","07:12"]},
        {trip: "Trip 2", times: ["10:40","10:48","10:56","11:04","11:12"]},
        {trip: "Trip 3", times: ["14:40","14:48","14:56","15:04","15:12"]},
        {trip: "Trip 4", times: ["18:40","18:48","18:56","19:04","19:12"]}
    ],
    "Route 10": [
        {trip: "Trip 1", times: ["06:45","06:53","07:01","07:09","07:17","07:25"]},
        {trip: "Trip 2", times: ["10:45","10:53","11:01","11:09","11:17","11:25"]},
        {trip: "Trip 3", times: ["14:45","14:53","15:01","15:09","15:17","15:25"]},
        {trip: "Trip 4", times: ["18:45","18:53","19:01","19:09","19:17","19:25"]}
    ]
};
