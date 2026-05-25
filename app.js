const express =  require('express')
const fs = require('fs')
const app = express()

app.get('/testing', (req, res)=>{
    res.send(`Hello from the server 4000 🐦‍🔥`)
})


app.get('/users', (req,res)=>{
    fs.readFile('usersData.json', 'utf-8', (err, data) => {

        if (err) {
            return res.status(500).json({
                message: "Error reading file"
            });
        }

        const users = JSON.parse(data);

        // pagination using page and limit
        const page = parseInt(req.query.page);
        const limit = parseInt(req.query.limit);

        // pagination formula
        const startIndex = (page -1) * limit;
        const endIndex = page * limit;

        // slice users 
        const paginatedUsers = users.slice(startIndex,endIndex);

        res.json({
            totalUsers: users.length,
            currentPage: page,
            totalPage: Math.ceil(users.length/limit),
            users: paginatedUsers
        });
    });

});

module.exports = app

