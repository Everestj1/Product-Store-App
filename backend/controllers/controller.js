import model from '../models/Product.js'
import mongoose from 'mongoose';


export const createProduct = async (req, res) => {
    const product = req.body;
    const newProduct = new model(product);
    if(!newProduct.name || !newProduct.price || !newProduct.image){
        res.status(400).json({success: false, message: "Please provide all fields"});
    }
    try{
        await newProduct.save();
        res.status(201).json({success:true, data:newProduct});
    } catch(err) {
        res.status(500).json({success: false, message: "Server Error"});
    }
}

export const deleteProduct = async (req, res) => {
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        res.status(404).json({success:false, message:"Invalid Product Id."});
    }
    try{
        await model.findByIdAndDelete(id);
        res.status(200).json({success:true, message:"Product Deleted!"});
    } catch(err) {
        res.status(500).json({success:false, message: "Server Error!"});
    }
}

export const getAllProducts = async (req, res) => {
    try{
        const result = await model.find({});
        res.status(200).json({success:true, data:result});
    } catch(err) {
        res.json({success:false, message:"Server Error."})
    }
}

export const updateProduct = async (req, res) => {
    const {id} = req.params;
    const product = req.body;
    if(!mongoose.Types.ObjectId.isValid(id)){
        res.status(404).json({success:false, message:"Invalid Product Id."});
    }
    try{
        const updatedProduct = await model.findByIdAndUpdate(id, product, {new:true});
        res.status(200).json({success:true, data:updatedProduct, message:"Product Updated Successfully"});
    } catch(err) {
        res.status(500).json({success:false, message:"Server Error."});
    }
}