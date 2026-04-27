const enquirymodel = require("../../models/enquirymodel");

let enquiryInsert = async (req, res) => {
    try {
        let { name, email, phone, message } = req.body;

        if (!name || !email || !phone || !message) {
            return res.status(400).json({
                status: 0,
                message: "All fields required"
            });
        }

        await enquirymodel.create({ name, email, phone, message });

        res.json({
            status: 1,
            message: "Enquiry saved"
        });

    } catch (err) {
        res.status(500).json({ status: 0, error: err.message });
    }
};


let enquirylist = async (req, res) => {
    try {
        let data = await enquirymodel.find();

        res.json({
            status: 1,
            enquiry: data
        });

    } catch (err) {
        res.status(500).json({ status: 0, error: err.message });
    }
};

module.exports = { enquiryInsert, enquirylist };