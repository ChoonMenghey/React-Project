export interface ProfileData {
    username: string,
    fName: string,
    lName: string,
    email: string,
    phone: string,
    position: string,
    imgUrl: string,
    country: string,
    password: string,
}

export const ProfileDetail: ProfileData[] = [
    {
        username: "CCM",
        fName: "Chew Mee",
        lName: "Cheah",
        email: "chewMee@gmail.com",
        phone: "012-34567890",
        position: "Team Leader",
        imgUrl: "/pic01.jpg",
        country: "Malaysia",
        password: "admin123"
    }
]