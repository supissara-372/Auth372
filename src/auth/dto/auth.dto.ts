// src/auth/dto/auth.dto.ts
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class AuthDto {
    @IsEmail({}, { message: 'รูปแบบอีเมลไม่ถูกต้อง' }) // ตรวจสอบรูปแบบอีเมล
    email: string;

    @IsNotEmpty()
    @MinLength(8, { message: 'รหัสผ่านต้องยาวอย่างน้อย 8 ตัวอักษร' }) // ตรวจสอบความยาวขั้นต่ำของรหัสผ่าน
    password: string; // รหัสผ่านต้องไม่ว่างและมีความยาวขั้นต่ำ 8 ตัวอักษร
}

