// src/auth/auth.controller.ts
import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dto/auth.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('signup') // สมัครสมาชิก ส่งต่อไปยัง AuthService
    signup(@Body() dto: AuthDto) {
        return this.authService.signUp(dto);
    }

    @Post('signin') // ล็อกอิน ส่งต่อไปยัง AuthService
    signin(@Body() dto: AuthDto) {
        return this.authService.signIn(dto);
    }

    @UseGuards(AuthGuard('jwt')) // ใช้ JWT Auth Guard
    @Get('profile')// ดูข้อมูลโปรไฟล์ผู้ใช้ ที่ล็อกอินแล้ว
    getProfile(@Req() req: any) {
        return req.user;
    }
}


