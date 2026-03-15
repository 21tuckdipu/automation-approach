
export interface UserSignUp{
    userName:string;
    userEmail:string;
}

export interface UserCreationData{
    titles:string,
    firstName:string,
    lastName:string,
    dateOfBirth:Array<string>,
    phoneNumber:string,
    password:string,
    newlettter:boolean,
    specialOffer:boolean,
    companyName:string,
    addressLine01:string,
    addressLine02:string,
    countryName:string,
    city:string,
    state:string,
    country:string,
    zipCode:string,
}

export interface SignInData{
    userEmail:string,
    password:string
}