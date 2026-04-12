export const loginDdt = {
        invalidCredential: {
            userEmail: "IAMDEAF@emiwayBantai.com",
            password: "Test1234@TT",
            expectedResponse: "Your email or password is incorrect!"
        },
        // blankUserEmail: {
        //     userEmail: "",
        //     password: "Test1234@TT",
        //     expectedResponse: "Please fill out this field."
        // },
        // blankPassword: {
        //     userEmail: "IAMDEAF@emiwayBantai.com",
        //     password: "",
        //     expectedResponse: "Please fill out this field."
        // },
        // bothBlank: {
        //     userEmail: "",
        //     password: "",
        //     expectedResponse: "Please fill out this field."
        // },
        // wrongEmailFormat: {
        //     userEmail: "1234556",
        //     password: "123",
        //     expectedResponse: "Please include an '@' in the email address."
        // },
        wrongPassword: {
            userEmail: "Eli.Boehm@gmail.com",
            password: "123",
            expectedResponse: "Your email or password is incorrect!"
        }
}

//Please include an '@' in the email address.
//'111111111111111111111111111111111111111111111111111111111111111111111' is missing an '@'