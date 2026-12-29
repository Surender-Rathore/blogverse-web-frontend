import axiosClient from './axiosClient';


export const doLogin = async({email, password})=>{
        const response = await axiosClient.post('/auth/login', {
                email:email,
                password:password
        });
        return response.data;
}