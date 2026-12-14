import { Client, Account, Avatars } from 'react-native-appwrite';

export const client = new Client()
  .setEndpoint('https://sgp.cloud.appwrite.io/v1')   // your project's API endpoint (Singapore region)
  .setProject('6aef51e20032e3727e06')              // your Project ID
  .setPlatform('dev.netninja.shelfie');       // same ID you entered in step 4

export const account = new Account(client); //creates a new instance of the Account class which connects to our backend using the above details
export const avatars = new Avatars(client);

//to know how to connect ot a specific project

//if we ever want to interact with the auhtnetication service from appwrite to do things like create new user,login,logout -> then we will use "account" object

