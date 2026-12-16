import { createRouter, createWebHashHistory } from "vue-router";
import Dashboard from "../components/Dashboard.vue";
import ExampleOne from "../components/ExampleOne.vue";
import ExampleTwo from "../components/ExampleTwo.vue";
import PlantillaBase from "../components/PlantillaBase.vue";
import ExampleThree from "../components/ExampleThree.vue";
import ExampleFour from "../components/ExampleFour.vue";
import ExampleFive from "../components/ExampleFive.vue";
import ExampleSix from "../components/ExampleSix.vue";
import ExampleSeven from "../components/ExampleSeven.vue";

export const links =[
    {name: "Plantilla base", to: "plantilla", component: PlantillaBase }, 
  {name: "Example 1", to: "example-1", component: ExampleOne }, 
  {name: "Example 2", to: "example-2", component: ExampleTwo }, 
  {name: "Example 3", to: "example-3", component: ExampleThree },
  {name: "Example 4", to: "example-4", component: ExampleFour},
  {name: "Example 5", to: "example-5", component: ExampleFive},
  {name: "Example 6", to: "example-6", component: ExampleSix},
  {name: "Example 7", to: "example-7", component: ExampleSeven},
]
export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes:[
    {
      path: "/",
      name: "Home",
      component: Dashboard,
      children: [ 
          ...links.map( route => ({
            path:`${ route.to}`,
            name: route.name,
            component: route.component
        }))
      ]
    }
  ]
});