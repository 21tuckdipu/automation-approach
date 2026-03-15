import { faker } from "@faker-js/faker";
import { UserSignUp, UserCreationData } from "../src.index";

export function createUserForSignUp(): UserSignUp {
    let name = faker.person.firstName('generic')
    return {
        userName: name,
        userEmail: faker.internet.email({ firstName: name })
    }
}

export function generateUserInfo(): UserCreationData {
    let titleList = faker.helpers.arrayElement(['mr','mrs']);
    let bool = faker.helpers.arrayElement([true,false]);
    let Month = faker.number.int({min:1 , max:12}).toString();
    let day = faker.number.int({min:1 , max:28}).toString();
    let year = faker.number.int({min:1900,max:2021}).toString();
    return {
        titles:titleList,
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        phoneNumber: faker.phone.number({style:'human'}),
        dateOfBirth:[day,Month,year],
        password: faker.internet.password(),
        newlettter: bool,
        specialOffer: bool,
        companyName: faker.company.name(),
        addressLine01: faker.location.streetAddress(),
        addressLine02: faker.location.streetAddress(),
        countryName: "India",
        state: faker.location.state(),
        city:faker.location.city(),
        country: faker.location.country(),
        zipCode: faker.location.zipCode()
    }
}
