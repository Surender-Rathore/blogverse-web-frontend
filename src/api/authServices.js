import axiosClient from './axiosClient';


export const doLogin = async({email, password})=>{
        const response = await axiosClient.post('/auth/login', {
                email:email,
                password:password
        });
        return response.data;
}

export const doRegister = async({name, email, password})=>{
        const { data } = await axiosClient.post('/auth/register', {
                name:name,
                email:email,
                password:password
        });
        return data;
};