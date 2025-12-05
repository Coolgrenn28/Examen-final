
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './pages/home/home'
import Usuario from './pages/usuario/usuario'
import Producto from './pages/producto/producto'
import Productos from './pages/producto/productos/productos'
import Motos from './pages/producto/motos/motos'
import Carro from './pages/producto/carros/carros'
import Agregar from './pages/producto/agregar/agregar'
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { Button, Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import InventoryIcon from '@mui/icons-material/Inventory';
import CategoryIcon from '@mui/icons-material/Category';
import PersonIcon from '@mui/icons-material/Person';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu';
import ControlPointIcon from '@mui/icons-material/ControlPoint';
import { useState } from 'react'
function App() {
  const [open, setOpen] = useState(true);
  const [widthDrawer, setWidthDrawer] = useState(250);

  return (
    <>
      <BrowserRouter>

        <Box sx={{ display: 'flex' }}>
          <AppBar position='fixed' style={{ zIndex: 999999999 }}>
            <Toolbar>
              <MenuIcon onClick={() => {
                setOpen(!open)
                if (open) {
                  setWidthDrawer(0)
                } else {
                  setWidthDrawer(250)
                }

              }} />
              <Typography variant='h5' >    192264 - Juan Esteban Paredes Franco /// 192305 - José Angel Santiago Ovallos  </Typography>
            </Toolbar>
          </AppBar>
          <Drawer
            variant='persistent'
            open={open}
            anchor='left'
            sx={{
              width: widthDrawer
            }}
          >
            <List>
              <ListItem disablePadding>
                <Link to={"/"}>
                  <ListItemButton sx={{ color: 'black' }} >
                    <ListItemIcon>
                      <InventoryIcon />
                    </ListItemIcon>
                    <ListItemText primary='home' />
                  </ListItemButton>
                </Link>
              </ListItem>
              <ListItem disablePadding>
                <Link to={"/producto/productos"} >
                  <ListItemButton sx={{ color: 'black' }}>
                    <ListItemIcon>
                      <InventoryIcon />
                    </ListItemIcon>
                    <ListItemText primary='Productos' />
                  </ListItemButton>
                </Link>
              </ListItem>
               <ListItem disablePadding>
                <Link to={"/producto/agregar"} >
                  <ListItemButton sx={{ color: 'black' }} >
                    <ListItemIcon>
                      <ControlPointIcon />
                    </ListItemIcon>
                    <ListItemText primary='Registrar producto' />
                  </ListItemButton>
                </Link>
              </ListItem>
              <ListItem disablePadding>
                <Link to={"/producto/motos"}  >
                  <ListItemButton sx={{ color: 'black' }}>
                    <ListItemIcon>
                      <CategoryIcon />
                    </ListItemIcon>
                    <ListItemText primary='Categorias' />
                  </ListItemButton>
                </Link>
              </ListItem>
              <ListItem disablePadding>
                <Link to={"/producto/carros"}  >
                  <ListItemButton sx={{ color: 'black' }}>
                    <ListItemIcon>
                      <PersonIcon />
                    </ListItemIcon>
                    <ListItemText primary='Usuarios' />
                  </ListItemButton>
                </Link>
              </ListItem>

            </List>
          </Drawer>
          <Box sx={{ paddingTop: '4em' }}>
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/usuario' element={<Usuario />} />
              <Route path='/producto' element={<Producto />} >
                <Route path='productos' element={<Productos />} />
                <Route path='motos' element={<Motos />} />
                <Route path='carros' element={<Carro />} />
                <Route path='agregar' element={<Agregar />} />
              </Route>
            </Routes>
          </Box>
        </Box>

      </BrowserRouter>
    </>
  )
}

export default App
