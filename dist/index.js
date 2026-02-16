"use strict";
//  interface MailRecipient {
//     email: string;
//     displayName: string;
//     message:string;
//  }
Object.defineProperty(exports, "__esModule", { value: true });
//  const sendEmail = (user: MailRecipient) => {
//     console.log(`Hello, ${user.displayName}! Sending email to ${user.email}...`)
//     console.log(user.message);
//  }
//  const mail: MailRecipient = {
//     email: 'asdads@gmail.com',
//     displayName:'Dexter',
//     message:'Привет, это мое первое письмо'
//  } //request('https://gmail.com/get_email')
//  sendEmail(mail) // sendEmail(request('https://gmail.com/get_email'));
//  interface DbUser {
//     readonly id: number;
//     readonly name: string;
//     age: string;
//  }
// type Status = string | number;
// const status: Status =  true;
// interface Vehicle {
//     brand: string;
//     speed: number;
//     isSuperCar: boolean;
// }
// interface Car extends Vehicle {
//     isCabriolet:boolean;
// }
// interface Truck extends Vehicle {
//     cargoCapacity: number;
// }
// const test1: Truck = {
//     brand: 'Audi',
//     speed: 300,
//     isSuperCar: false,
//     cargoCapacity:  4000,
// }
// type UserName = string | null;
// interface UserInDb  {
//     name: UserName;
// }
// const alex: UserInDb = {
//     name:'Alex',
// };
// alex.name = null 
// type Level = 'junior' | 'midle' | 'senioir';
// interface Developer {
//     login: string;
//     skils: string[]; // -   масив строк 
//     isLookingForJob?: boolean;
//     level: Level;
// }
// const vkatNenaZalypy: Developer = {
//     login: 'dev_zalypkin',
//     skils: ['с++', 'python','JS'],
//     isLookingForJob: true,
//     level: 'midle'
// };
// interface IProduct {
//     id: string;
//     price: number;
//     title: string;
// }
// interface ICartEntry  {
//     product: IProduct;
//     quantity: number;
// }
// function calculateTotal(cart:ICartEntry[]):number {
//     let total = 0 
//     for (const item of cart ) {
//         total += item.product.price * item.quantity;
//     }
//     return total;
// }
// const cart: ICartEntry[] =[
//     { product: {id: '1212', price: 1255, title: 'MacBook',},
//       quantity: 5
//     },
//     {
//       product: {id:'1313',price:2555, title:'Lenovo',},
//       quantity: 10
//     },
// ]
// const result = calculateTotal(cart);
// console.log(result);
