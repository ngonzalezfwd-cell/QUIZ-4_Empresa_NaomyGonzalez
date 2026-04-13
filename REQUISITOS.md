1. Clase Empresa
Debe contener:
 Un atributo nombre.
 Una lista de departamentos.
 Un método para agregar departamentos.
 Un método para mostrar toda la información de la empresa.

2. Clase Departamento
Debe contener:
 Un atributo nombre del departamento.
 Una lista de empleados.
 Un método para agregar empleados al departamento.
 Un método para mostrar los empleados del departamento.

Ejemplos de departamentos:
 Desarrollo
 Diseño
 QA
 Marketing
 Recursos Humanos

3. Clase Empleado
Debe contener:
 Nombre del empleado
 Puesto o cargo
 Un método para mostrar la información del empleado
Ejemplo:
Nombre: Ana López
Puesto: Frontend Developer

Funcionalidades del sistema
El sistema debe funcionar mediante un menú en consola que permita realizar las
siguientes acciones:
1. Crear un departamento
2. Agregar un empleado a un departamento
3. Mostrar la información completa de la empresa
4. Salir del sistema

Persistencia de datos
Para almacenar la información del sistema pueden utilizar localStorage.
Esto permitirá que los datos de:
 Departamentos
 Empleados

se mantengan guardados incluso después de recargar la aplicación.
Importante:
Aunque se utilice localStorage, el sistema debe mantener la estructura basada
en Programación Orientada a Objetos, utilizando clases para Empresa,
Departamento y Empleado.
Es decir:
 localStorage solo debe utilizarse para guardar y recuperar datos.
 La lógica del sistema debe seguir basada en clases y objetos.