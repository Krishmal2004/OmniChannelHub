const express = require('express');
const app = express();
app.use(express.json());

app.get('/inventory/:item',(req,res) => {
    console.log(`[Inventory] Checking stock for &{req.params.item}`);
    res.json({item: req.params.item, stock: 100});
})

app.post('/payment', (req, res) => {
    console.log(`[Payment] Processing $${req.body.amount}`);
    res.json({ status: "success", transactionId: "txn_8989", amount: req.body.amount });
});

app.post('/crm/update', (req, res) => {
    console.log(`[CRM] Logging purchase for customer`);
    res.json({ status: "customer_logged", crmId: "crm_123" });
});

app.listen(3000, () => console.log('Mock external systems running on http://localhost:3000'));