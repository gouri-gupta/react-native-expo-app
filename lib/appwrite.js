import { Client, Account, Avatars } from 'react-native-appwrite';

export const client = new Client()
  .setProject('6aef51e20032e3727e06')              // your Project ID
  .setPlatform('dev.netninja.shelfie');       // same ID you entered in step 4

export const account = new Account(client); //creates a new instance of the Account class which connects to our backend using the above details
export const avatars = new Avatars(client);

//to know how to connect ot a specific project