export type User = {id: number, email: string, first_name: string, last_name: string, data_nascimento: string | null, is_staff: boolean, is_superuser: boolean, is_active: boolean};

export type UserUpdate = Pick<User, "id" | "email" | "first_name" | "last_name" | "data_nascimento">

export type UserRegister = Pick<User, "email" | "first_name" | "last_name"> & {
    password: string;
    confirm_password: string;
}