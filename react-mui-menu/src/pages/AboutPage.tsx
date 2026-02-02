import { Paper, Typography } from "@mui/material";

export default function AboutPage() {
  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
      Información del Sistema
      </Typography>

      <Typography color="text.secondary">
      Este sistema permite gestionar productos y realizar cálculos básicos como valor total, IVA y descuentos. En la sección “Productos”, se consume una API pública de Dragon Ball que incluye imágenes en el campo image.
      </Typography>
      <Typography color="text.secondary">
      Detalle didáctico: El listado trabaja con paginación (page/limit), manejo de errores y renderizado dinámico. Luego puedes pedir a los estudiantes que migren esta lógica a React usando estado y efectos.
      </Typography>

      <center>
           <img src= "https://fastly.picsum.photos/id/253/1200/500.jpg?hmac=Uu07CFkj7qMUXW7nLK_YKLh3ZDoYXN3jU4FN4GN_2l4" alt=""/>
       </center >


      <Typography sx={{ mt: 2 }}>
        Reglas: 6 páginas en <strong>src/pages</strong> y sin crear capas extra de servicios.
      </Typography>
    </Paper>
  );
}