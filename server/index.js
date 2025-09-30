const express = require('express');
const cors = require('cors');
const app = express();
const sequelize = require('./config/database');
const Medicine = require('./models/medicine');

app.use(express.json());
app.use(cors());
sequelize.sync().then(()=> {
    console.log("Medicine table synced successfully.");
});

app.get('/medicines', async (req,res)=> {
    try{
        const medicines = await Medicine.findAll();
        res.json(medicines);
    }
    catch(error){
        res.status(500).json({error: 'Failed to fetch medicines'});
    }
});

app.post('/medicines', async (req,res)=> {
    try{
        const { name, quantity, expiryDate } = req.body;
        const newMedicine = await Medicine.create({
            name,
            quantity,
            expiryDate
        });
        res.status(201).json(newMedicine);
    }
    catch(error){
        res.status(500).json({error: 'Failed to add medicine'});
    }
});
app.listen(3001, ()=> {
    console.log('Server is running on port 3001');
})