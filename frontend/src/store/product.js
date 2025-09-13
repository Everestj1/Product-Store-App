import {create} from 'zustand'
import axios from 'axios'


export const useProductStore = create((set) => ({
    products: [],
    setProducts: (products) => set({products}),

    createProduct: async (newProduct) => {
        if(!newProduct.name || !newProduct.price || ! newProduct.image){
            return {success:false, message:"Please fill in all details."}
        }
        const res = await axios.post("/api/create-product",newProduct);
        // const res = await fetch("/api/create-product", {
        //     method: "POST",
        //     headers:{
        //         "Content-Type": "application/json"
        //     },
        //     body: JSON.stringify(newProduct)
        // });
// Fetch function receives the response as a stream if raw bytes coming from the server
// so data has to convert this to a JS object by calling .json()
        // const data = await res.json();
        set((state) => ({products: [...state.products, res.data.data]}));
        return {success:true, message:"Product Added successfully!"}
    },
    fetchProducts: async () => {
        const res = await axios.get("/api/get-products");
        console.log(res.data.data)
        set({products: res.data.data})
    },
    deleteProduct: async (pid) => {
        const res = await axios.delete(`/api/delete-product/${pid}`);
        if(!res.data.success){
            return {success:false, message:res.data.message};
        }
        // Updates the UI immediately, without requiring a refresh
        set((state) => ({ products: state.products.filter((product) => product._id !== pid) }));
        // () and return do the same thing
        // () after =>, is shorthand, both return the object
        return {success:true, message:res.data.message};
    },
    updateProduct: async (pid, updatedProduct) => {
        const res = await axios.put(`/api/update-product/${pid}`, updatedProduct);
        if(!res.data.success){
            return {success:res.data.success, message:res.data.message}
        }
        set((state) => ({
            products: state.products.map((product) => (product._id === pid ? res.data.data : product))
        }))
        return {success:res.data.success, message:res.data.message}
    }
}))