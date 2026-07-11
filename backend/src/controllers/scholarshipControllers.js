const {user,scholarship} = require('../models/models.js');

async function getAllScholarships(req, res) {
    try {
        const scholarships = await scholarship.find();
        return res.status(200).json(scholarships);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function getScholarshipById(req, res) {
    try {
        const scholarshipId = req.params.id;
        const foundScholarship = await scholarship.findById(scholarshipId);
        if (!foundScholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }
        return res.status(200).json(foundScholarship);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function postScholarship(req,res){
    if(!req.user || req.user.role !== 'admin'){
        return res.status(403).json({ message: 'Access denied' });
    }
    try{
        if(!req.body.title || !req.body.description || !req.body.deadline || !req.body.eligibilityCriteria || !req.body.officialLink || !req.body.category || !req.body.state || !req.body.status){
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const newScholarship = await scholarship.create(req.body);
        await newScholarship.save();
        return res.status(201).json({ message: 'Scholarship created successfully' });
    }
    catch(error){
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function updateScholarship(req, res) {
    if(!req.user || req.user.role !== 'admin'){
        return res.status(403).json({ message: 'Access denied' });
    }
    try {
        const scholarshipId = req.params.id;
        const updatedScholarship = await scholarship.findByIdAndUpdate(scholarshipId, req.body, { returnDocument: 'after' });
        if (!updatedScholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }
        return res.status(200).json({ message: 'Scholarship updated successfully'});
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function deleteScholarship(req, res) {
    if(!req.user || req.user.role !== 'admin'){
        return res.status(403).json({ message: 'Access denied' });
    }
    try {
        const scholarshipId = req.params.id;
        const deletedScholarship = await scholarship.findByIdAndDelete(scholarshipId);
        if (!deletedScholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }
        return res.status(200).json({ message: 'Scholarship deleted successfully' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

module.exports = { getAllScholarships, getScholarshipById, postScholarship, updateScholarship, deleteScholarship };