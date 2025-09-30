import {HobbyModel} from './hobby-model';

export interface FrontendModel {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  framework: string;
  frameworkVersion: string;
  email: string;
  hobbies: HobbyModel[];
}
