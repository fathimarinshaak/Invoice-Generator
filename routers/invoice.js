const { addinvoice, postaddinvoice, viewinvoice, viewAllInvoices, changeStatus, deleteinvoice } = require('../controller/invoice')

const router = require('express').Router()

router
    .route('/')
    .get(viewAllInvoices)

router
    .route('/view/:invoiceNumber')
    .get(viewinvoice)

router
    .route('/add')
    .get(addinvoice)
    .post(postaddinvoice)

router
    .route('/changestatus/:invoiceNumber')
    .post(changeStatus)

router
    .route('/delete/:invoiceNumber')
    .get(deleteinvoice)


module.exports = router