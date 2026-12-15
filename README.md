# Mision_6_Alvaro_Herrero_Bayon

Misión M6 · Boss Final: Next.JS — Web Development I.

## Cómo probarlo
Abre en el buscador http://localhost:3000/. Es Log Pose, la 
wiki de One Piece de la mision pasada a Next.js con App Router. 
En personajes están los carteles de Se busca y un formulario 
para publicar uno nuevo, cada pirata tiene su ficha en 
persoanje/[slug]. Si no existe, sale un 404 propio.

## Uso de IA
Usé Claude como ayuda a la hora de hacer parte del codigo.
Ejemplo 1: "Como puedo hacer el formulario para crear los 
carteles de se busca?".
Ejemplo 2: "Que cambios tendria que hacer si quisiera usar 
este proyecto (introducir mision 5) para hacer esta mision?"
Ejemplo 3: "Me esta dando este error (introducir error en 
concreto) por que es?"


## Autopsia
1. El corrector me sugería que las páginas hicieran fetch a mi API desde 
el servidor. No lo hice porque un Server Component ya está en el servidor 
y pedirse los datos a sí mismo es un viaje para nada. La API la usa el 
formulario, que está en el navegador.
2. La IA me recomendaba que usara TypeScript y de hecho el proyecto fue 
empezado en ello pero dado que no tengo mucha idea de ello decidi migrarlo 
a javascript.