import { Button, CardActionArea, CardContent, CardMedia, CircularProgress, Grid, Typography } from "@mui/material"
import { getModelo } from '../../../services/moto.service'
import { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import { useNavigate } from "react-router";

export default function Motos () {
    const navigator = useNavigate();
    const [producto , setProducto] = useState([])
    const [loader , setLoader] = useState(true);

    useEffect(   ()=>{
        traer();
    }   , []    )

    const traer = async () => {
        setLoader(true);
        const data =  await getModelo();
        setProducto(data)
        setLoader(false);
    }

    if(loader){
        return <CircularProgress />
    }

    return (<div>
        <h1>Categorias</h1>
        <Grid container spacing={2}>
            {
                producto.map( (res)=>{
                    return (
                        <Grid size={4}>
                            <Card>
                                <CardMedia 
                                    component={"img"}
                                    height={190}
                                    image={res.image}
                                />
                                <CardContent>
                                    <Typography variant="h5" component="div">{res.name}</Typography>
                                    <Typography component={"div"} variant="p">{ res.slug}</Typography>
                                </CardContent>
                            </Card> 

                        </Grid>
                    )
                } )
            }

            

        </Grid>



    </div>)
}