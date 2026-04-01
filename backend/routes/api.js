const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();
const User = mongoose.model('User');
const Pinfo = mongoose.model('Pinfo');

function hasValidId(id) {
    return mongoose.Types.ObjectId.isValid(id);
}

function sendServerError(res, err) {
    console.log(err);
    res.status(500).send(err);
}

router.post('/postProductInfo', async (req, res) => {
    try {
        const product = new Pinfo(req.body);
        const data = await product.save();
        console.log(data);
        res.status(200).send(data);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.post('/postInfo', async (req, res) => {
    try {
        const user = new User(req.body);
        const data = await user.save();
        console.log(data);
        res.status(200).send(data);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.get('/getUserInfo', async (req, res) => {
    try {
        const data = await User.find();
        console.log(data);
        res.status(200).send(data);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.get('/getProductInfo', async (req, res) => {
    try {
        const data = await Pinfo.find();
        console.log(data);
        res.status(200).send(data);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.get('/getById/:id', async (req, res) => {
    if (!hasValidId(req.params.id)) {
        return res.status(400).send({ message: 'Invalid product id' });
    }

    try {
        const data = await Pinfo.findById(req.params.id);
        console.log(data);
        res.status(200).send(data ? [data] : []);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.get('/getProductById/:id', async (req, res) => {
    if (!hasValidId(req.params.id)) {
        return res.status(400).send({ message: 'Invalid product id' });
    }

    try {
        const data = await Pinfo.findById(req.params.id);
        console.log(data);
        res.status(200).send(data ? [data] : []);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.put('/updateDataById/:id', async (req, res) => {
    if (!hasValidId(req.params.id)) {
        return res.status(400).send({ message: 'Invalid product id' });
    }

    try {
        const data = await Pinfo.updateOne({ _id: req.params.id }, { $set: req.body });
        console.log(data);
        res.status(200).send(data);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.delete('/deleteDataById/:id', async (req, res) => {
    if (!hasValidId(req.params.id)) {
        return res.status(400).send({ message: 'Invalid product id' });
    }

    try {
        const data = await Pinfo.deleteOne({ _id: req.params.id });
        res.status(200).send(data);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.get('/getDataByProduct/:name', async (req, res) => {
    try {
        const data = await Pinfo.find({ Product: req.params.name });
        console.log(data);
        res.status(200).send(data);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.put('/updateUserById/:id', async (req, res) => {
    if (!hasValidId(req.params.id)) {
        return res.status(400).send({ message: 'Invalid user id' });
    }

    try {
        const data = await User.updateOne({ _id: req.params.id }, { $set: req.body });
        console.log(data);
        res.status(200).send(data);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.delete('/deleteUserById/:id', async (req, res) => {
    if (!hasValidId(req.params.id)) {
        return res.status(400).send({ message: 'Invalid user id' });
    }

    try {
        const data = await User.deleteOne({ _id: req.params.id });
        res.status(200).send(data);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.get('/getUserById/:id', async (req, res) => {
    if (!hasValidId(req.params.id)) {
        return res.status(400).send({ message: 'Invalid user id' });
    }

    try {
        const data = await User.findById(req.params.id);
        console.log(data);
        res.status(200).send(data ? [data] : []);
    } catch (err) {
        sendServerError(res, err);
    }
});

router.get('/userData/:mail', async (req, res) => {
    try {
        const data = await User.find({ Email: req.params.mail });
        console.log(data);
        res.status(200).send(data);
    } catch (err) {
        sendServerError(res, err);
    }
});

module.exports = router;
