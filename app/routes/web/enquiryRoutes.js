let express=require('express');
const { enquiryInsert, enquirylist } = require('../../controllers/web/enquirycontroller');
let enquiryroutes=express.Router();
enquiryroutes.post('/insert',enquiryInsert);
enquiryroutes.get('/view',enquirylist);

module.exports=enquiryroutes;
