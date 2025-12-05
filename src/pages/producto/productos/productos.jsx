import { Button, CardActionArea, CardContent, CardMedia, CircularProgress, Grid, Typography } from "@mui/material"
import { getProductos } from "../../../services/productoo.service"
import { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import { useNavigate } from "react-router";

export default function Producto () {
    const navigator = useNavigate();
    const [producto , setProducto] = useState([])
    const [loader , setLoader] = useState(true);

    useEffect(   ()=>{
        traer();
    }   , []    )

    const traer = async () => {
        setLoader(true);
        const data =  await getProductos();
        setProducto(data)
        setLoader(false);
    }

    if(loader){
        return <CircularProgress />
    }

    return (<div>
        <h1>Productos Validos</h1>
        <Grid container spacing={2}>
            {
                producto.map( (res)=>{
                    return (
                        <Grid size={4}>
                            <Card>
                                <CardMedia 
                                    component={"img"}
                                    height={400}
                                    image={res.images}
                                />
                                <CardContent>
                                    <Typography variant="h4" component="div">{res.title}</Typography>
                                    <Typography component={"div"} variant="p">{ res.description}</Typography>
                                    <Typography component={"div"} variant="h4" sx={{ mt: 2, textAlign: 'right'}}> $ { res.price}</Typography>
                                </CardContent>
                            </Card> 

                        </Grid>
                    )
                } )
            }

            

        </Grid>



    </div>)
}