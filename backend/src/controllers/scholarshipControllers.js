const {user,scholarship} = require('../models/models.js');

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function getAllScholarships(req, res) {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, Math.min(parseInt(req.query.limit, 10) || 12, 100));
    const offsetQuery = req.query.offset;
    const offset = Number.isInteger(parseInt(offsetQuery, 10))
      ? Math.max(0, parseInt(offsetQuery, 10))
      : (page - 1) * limit;

    const filter = {};

    if (req.query.search) {
      const search = req.query.search.trim();
      const regex = new RegExp(escapeRegExp(search), "i");
      filter.$or = [
        { title: regex },
        { provider: regex },
        { description: regex },
        { eligibility: regex },
        { category: regex },
        { state: regex },
      ];
    }

    if (req.query.state) {
      filter.state = new RegExp(`^${escapeRegExp(req.query.state.trim())}$`, "i");
    }

    if (req.query.status) {
      filter.status = new RegExp(`^${escapeRegExp(req.query.status.trim())}$`, "i");
    }

    if (req.query.provider) {
      filter.provider = new RegExp(`^${escapeRegExp(req.query.provider.trim())}$`, "i");
    }

    let sort = { createdAt: 1, _id: 1 };
    switch (req.query.sort) {
      case "Newest":
        sort = { createdAt: -1, _id: -1 };
        break;
      case "Oldest":
        sort = { createdAt: 1, _id: 1 };
        break;
      case "Nearest Deadline":
        sort = { deadline: 1 };
        break;
      case "Farthest Deadline":
        sort = { deadline: -1 };
        break;
      default:
        sort = { createdAt: 1, _id: 1 };
    }

    const [items, total] = await Promise.all([
      scholarship.find(filter).sort(sort).skip(offset).limit(limit),
      scholarship.countDocuments(filter),
    ]);

    return res.status(200).json({ items, total, page, limit, offset });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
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