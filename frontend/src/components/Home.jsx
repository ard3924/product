import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosinterceptor';



const Home = () => {
    let token = localStorage.getItem('token');
    const [products, SetProducts] = useState([])

    useEffect(() => {
        axios.get('http://localhost:5000/prod/')
            .then(response => {
                console.log(response.data);
                SetProducts(response.data)

            })
            .catch(error => {
                console.error(error);
                alert("Failed to fetch products");

            });

    }, []);

    const deleteProduct = (id) => {
        axiosInstance.delete(`http://localhost:5000/prod/delete/${id}`)
            .then(response => {
                window.location.reload();
            }
            )
            .catch(error => {
                console.error("There was an error deleting the product!", error);
                alert("Failed to delete product");
            });
    }
    let navigate = useNavigate();
    let updateProduct = (product) => {
        navigate('/add', { state: { product } });
    }
    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            {products.map((product, index) =>
                <Card key={index} sx={{ maxWidth: 345, marginTop: 6, padding: 5 }}>
                    <CardMedia
                        component="img"
                        height="200"
                        sx={{
                            height: 140
                        }}
                        title={product.title}
                        image={product.imageurl} />
                    <CardContent>
                        <Typography gutterBottom variant="h6" component="div">
                            {product.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {product.description}
                        </Typography>
                        <Typography variant="body2" color={product.status === "Available" ? "green" : "red"}>
                            {product.status}
                        </Typography>
                    </CardContent>
                    <CardActions>
                        {token && (
                            <>
                                <Button size="small" color="primary" onClick={() => updateProduct(product)}>
                                    Edit
                                </Button>
                                <Button size="small" color="error" onClick={() => {
                                    deleteProduct(product._id)
                                }}>
                                    Delete
                                </Button>
                            </>
                        )}
                    </CardActions>


                </Card>
            )}
        </div>
    );
}

export default Home
