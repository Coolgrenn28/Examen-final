import { Button, CardActionArea, CardContent, CardMedia, CircularProgress, Grid, Typography, Avatar, Box } from "@mui/material"
import { getProducto } from "../../../services/producto.service"
import { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import { useNavigate } from "react-router";
import { Height } from "@mui/icons-material";

export default function Carro () {
    const navigator = useNavigate();
    const [ producto, setProducto] = useState([]);
    const [ loader, setLoader] = useState(true);

    useEffect(   ()=>{
        traer();
    }   , []    )


    const traer =  async () => {
        setLoader(true);
        const prod = await getProducto();
        setProducto(prod)
        setLoader(false);
    }

    if(loader){
        return <CircularProgress />
    }


    return (<div>
        <h1>Usuarios</h1>
        <Grid container spacing={2}>
            { producto.map( res=> { 
                    return  <Grid size={{ md: 4 , xs: 12 , lg: 4}} >
                                <Card >
                                    <CardActionArea>
                                        <CardContent >

                                            <Box display="flex" alignItems="center" gap={2}>
                                                <Avatar src={ res.avatar } ></Avatar>

                                                <Box>

                                                    <Typography variant="h6" component="div" >{res.name}</Typography>
                                                    <Typography variant="body2" color="text.secondary" >{ res.email}</Typography>

                                                </Box>
                                            </Box>
                                            
                                            
                                            
                                            
                                              
                                        </CardContent>
                                    </CardActionArea>
                                </Card>
                        </Grid>
            }) }
        </Grid>


           


 
    </div>)

    
}