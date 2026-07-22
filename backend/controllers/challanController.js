const createChallan = async (req, res) => {
    res.json({
        message: "Create Challan API Working"
    });
};

const getChallans = async (req, res) => {
    res.json({
        message: "Get Challans API Working"
    });
};

const getChallanById = async (req, res) => {
    res.json({
        message: "Get Challan By ID API Working",
        id: req.params.id
    });
};

const deleteChallan = async (req, res) => {
    res.json({
        message: "Delete Challan API Working",
        id: req.params.id
    });
};

module.exports = {
    createChallan,
    getChallans,
    getChallanById,
    deleteChallan
};