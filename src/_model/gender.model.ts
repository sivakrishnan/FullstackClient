import { CommonColumnModel } from "./commoncolumn.model";

export interface GenderModel extends CommonColumnModel {
    pkmasGenderID: number;
    genderName: string;
}