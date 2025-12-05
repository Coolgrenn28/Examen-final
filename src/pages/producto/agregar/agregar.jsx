import { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert
} from "@mui/material";

export default function CrearProducto() {
  const [producto, setProducto] = useState({
    nombre: "",
    precio: "",
    descripcion: "",
    categoria: "",
    imagenUrl: ""
  });

  const [categorias, setCategorias] = useState([]);
  const [cargandoCategorias, setCargandoCategorias] = useState(true);
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [errorCategorias, setErrorCategorias] = useState("");

  // Cargar categorías al montar el componente
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const response = await fetch("https://api.escuelajs.co/api/v1/categories");
        if (!response.ok) throw new Error("Error al cargar categorías");
        const data = await response.json();
        setCategorias(data);
      } catch (error) {
        setErrorCategorias("No se pudieron cargar las categorías");
        console.error(error);
      } finally {
        setCargandoCategorias(false);
      }
    };

    fetchCategorias();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProducto((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMensaje("");

    // Validar campos
    if (!producto.nombre.trim()) {
      setMensaje("El título es obligatorio");
      setLoading(false);
      return;
    }
    if (!producto.precio) {
      setMensaje("El precio es obligatorio");
      setLoading(false);
      return;
    }
    if (!producto.descripcion.trim()) {
      setMensaje("La descripción es obligatoria");
      setLoading(false);
      return;
    }
    if (!producto.categoria) {
      setMensaje("Selecciona una categoría");
      setLoading(false);
      return;
    }
    if (!producto.imagenUrl.trim()) {
      setMensaje("La URL de la imagen es obligatoria");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://api.escuelajs.co/api/v1/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: producto.nombre,
          price: parseFloat(producto.precio),
          description: producto.descripcion,
          categoryId: parseInt(producto.categoria),
          images: [producto.imagenUrl],
        }),
      });

      if (!response.ok) throw new Error("Error al crear el producto");

      setMensaje("Producto creado exitosamente");
      setProducto({ nombre: "", precio: "", descripcion: "", categoria: "", imagenUrl: "" });

    } catch (error) {
      setMensaje(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 5, border: '1px solid', borderRadius: 3, boxShadow: 1, width: '100%', borderColor: 'grey.300', p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Registrar producto
      </Typography>

      {errorCategorias && <Alert severity="warning" sx={{ mb: 2 }}>{errorCategorias}</Alert>}

      <form onSubmit={handleSubmit}>
        <TextField
          label="Título"
          name="nombre"
          value={producto.nombre}
          onChange={handleChange}
          sx={{ m: 1, width: "50ch" }}
          required
        />

        <TextField
          label="Precio"
          type="number"
          name="precio"
          value={producto.precio}
          onChange={handleChange}
          sx={{ m: 1 , width: "10ch" }}
          inputProps={{ step: "0.01", min: "0" }}
          required
        />

        <TextField
          label="Descripción"
          name="descripcion"
          value={producto.descripcion}
          onChange={handleChange}
          multiline
          sx={{ m: 1, width: "30ch" }}
          required
        />

        <FormControl sx={{ m: 1, width: "30ch" }} required>
          <InputLabel id="categoria-label">Categoría</InputLabel>
          <Select
            labelId="categoria-label"
            id="categoria-select"
            name="categoria"
            value={producto.categoria}
            label="Categoría"
            onChange={handleChange}
            disabled={cargandoCategorias}
          >
            <MenuItem value="">
              {cargandoCategorias ? "Cargando..." : "-- Selecciona una categoría --"}
            </MenuItem>
            {categorias.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
          {cargandoCategorias && <CircularProgress size={20} sx={{ mt: 1 }} />}
        </FormControl>

        <TextField
          label="URL de Imagen"
          name="imagenUrl"
          value={producto.imagenUrl}
          onChange={handleChange}
          sx={{ m: 1 , width: "62ch" }}
          required
        />

        <Button type="submit" variant="contained" fullWidth disabled={loading} sx={{width:'30ch'}}>
          {loading ? "Guardando..." : "Guardar Producto"}
        </Button>

        {mensaje && (
          <Alert
            severity={mensaje.toLowerCase().includes("error") ? "error" : "success"}
            sx={{ mt: 2 }}
          >
            {mensaje}
          </Alert>
        )}
      </form>
    </Box>
  );
}