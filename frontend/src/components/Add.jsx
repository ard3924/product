import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useEffect } from 'react';
import axiosInstance from '../axiosinterceptor';

const Add = () => {
    const [form, setForm] = useState({
        title: '',
        description: '',
        status: '',
        imageurl: '',
    });

    let navigate = useNavigate();
    let location=useLocation()

    function submitform(e) {
      e.preventDefault();
      if (location.state!=null){
        axiosInstance.put(`http://localhost:5000/prod/edit/${location.state.product._id}`,form)
        .then((res)=>{
            console.log('Product updated:', res.data);
            alert('Product updated successfully!')
            navigate('/')

        })
        .catch((error)=>{
            console.error(error);
            alert('Failed to update product');

        })
      }
      else{
        axiosInstance.post('http://localhost:5000/prod/add', form)
            .then((res) => {
                console.log('Product added:', res.data);
                alert('Product added successfully!');
                // reset form
                setForm({ title: '', description: '', status: '', imageurl: '' });
                // navigate back to home
                navigate('/');
            })
            .catch((err) => {
                console.error(err);
                alert('Failed to add Product');
            });
        }
    }
    //update form values
    function valueupdate(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    
    //if location state is not null, it means we are updating a blog
    //so we set the form values to the blog data
    
useEffect(() => {
    if (location.state !== null) {
        setForm({
            ...form,
            title: location.state.product.title,
            description: location.state.product.description,
            status: location.state.product.status,
            imageurl: location.state.product.imageurl
        });
    }
}, []);
return (
    <div style={{ marginLeft: "400px", marginTop: "80px" }}>
        <h2 style={{ marginLeft: "100px" }}>ADD PRODUCT</h2>
        <Box
            component="form"
            sx={{ '& > :not(style)': { m: 1, width: '50ch' } }}
            noValidate
            autoComplete="off"
        >
            <TextField
                label="Product Title"
                variant="outlined"
                type="text"
                value={form.title}
                name="title"
                onChange={valueupdate}
            /><br />

            <TextField
                label="Product Description"
                variant="outlined"
                type="text"
                value={form.description}
                name="description"
                onChange={valueupdate}
            /><br />

            <TextField
                label="status"
                variant="outlined"
                type="text"
                name="status"
                value={form.status}
                onChange={valueupdate}
            /><br />

            <TextField
                label="Image URL"
                variant="outlined"
                type="text"
                name="imageurl"
                value={form.imageurl}
                onChange={valueupdate}
            /><br />

            <Button variant="contained" type="submit" style={{ backgroundColor: "green" }} onClick={submitform}>
                    {location.state ? "Update Product" : "ADD Product"}
            </Button>
        </Box>
    </div>
);
}

export default Add;