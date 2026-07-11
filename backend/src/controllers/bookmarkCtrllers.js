const {user, scholarship} = require('../models/models.js');

async function addBookmark(req, res) {
    try {
        const userId = req.user.id;
        const scholarshipId = req.params.id;
        const foundUser = await user.findById(userId);
        if (!foundUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        const foundScholarship = await scholarship.findById(scholarshipId);
        if (!foundScholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }
        if (foundUser.bookmarks.includes(scholarshipId)) {
            return res.status(400).json({ message: 'Scholarship already bookmarked' });
        }
        foundUser.bookmarks.push(scholarshipId);
        await foundUser.save();
        return res.status(200).json({ message: 'Bookmark added successfully' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function getBookmarks(req,res){
    try{
        const userId = req.user.id;
        const foundUser = await user.findById(userId);
        if(!foundUser){
            return res.status(404).json({ message: 'User not found' });
        }
        const bookmarks = (await foundUser.populate('bookmarks')).bookmarks;
        return res.status(200).json({ bookmarks });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function removeBookmark(req, res) {
    try {
        const userId = req.user.id;
        const scholarshipId = req.params.id;
        const foundUser = await user.findById(userId);
        if (!foundUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        const foundScholarship = await scholarship.findById(scholarshipId);
        if (!foundScholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }
        const bookmarkIndex = foundUser.bookmarks.indexOf(scholarshipId);
        if (bookmarkIndex === -1) {
            return res.status(400).json({ message: 'Bookmark not found' });
        }
        foundUser.bookmarks.splice(bookmarkIndex, 1);
        await foundUser.save();
        return res.status(200).json({ message: 'Bookmark removed successfully' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

module.exports = { addBookmark, getBookmarks, removeBookmark };