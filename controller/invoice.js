const Invoice = require("../models/invoice");

exports.addinvoice = async (req, res) => {
    res.render("addinvoice");
};

exports.postaddinvoice = async (req, res) => {
    try {
        const {
            customerName,
            customerEmail,
            customerAddress,
            items,
            Totalprice
        } = req.body;

        const processedItems = items.map(item => ({
            name: item.name,
            quantity: Number(item.quantity),
            price: Number(item.price),
            total: Number(item.quantity) * Number(item.price)
        }));

        await Invoice.create({
            invoiceNumber: `INV-${Date.now()}`,
            customerName,
            customerEmail,
            customerAddress,
            items: processedItems,
            Totalprice,
        });

        res.redirect("/invoice");
    } catch (error) {
        console.log(error);
    }
}


exports.viewAllInvoices = async (req, res) => {
    try {

        const invoices = await Invoice.find()
        const totalcustomers = invoices.length
        let totalpaid = 0
        let totalpending = 0
        let totalpaidamount = 0
        let totalpendingamount = 0

        invoices.forEach(i => {
            if (i.status) {
                totalpaid++
                totalpaidamount += i.Totalprice
            } else {
                totalpending++;
                totalpendingamount += i.Totalprice
            }
        })
        console.log(totalpaid, totalpaidamount)

        res.render("viewallinvoice", { invoices, totalcustomers, totalpaid, totalpending, totalpaidamount, totalpendingamount });
    } catch (error) {
        console.log(error);
    }
};

exports.viewinvoice = async (req, res) => {
    try {
        const { invoiceNumber } = req.params
        const invoice = await Invoice.findOne({ invoiceNumber: invoiceNumber });
        res.render("viewinvoice", { invoice });
    } catch (error) {
        console.log(error);
    }
};

exports.changeStatus = async (req, res) => {
    try {
        const { invoiceNumber } = req.params
        const {date} = req.body
        const invoice = await Invoice.findOne({ invoiceNumber: invoiceNumber });


        await Invoice.updateOne(
            { invoiceNumber: invoiceNumber },
            { $set: { 
                status: !invoice.status,
                paymentdate:date
             } 
            }
        )

        return res.redirect('/invoice')
    } catch (error) {
        console.log(error)
    }
}

exports.deleteinvoice = async (req, res) => {
    try {
        const { invoiceNumber } = req.params

        await Invoice.deleteOne({
            invoiceNumber: invoiceNumber
        })
        return res.redirect('/invoice')
    } catch (error) {
        console.log(error)
    }
}

