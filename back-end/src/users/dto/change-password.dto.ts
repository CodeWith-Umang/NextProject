import { IsNotEmpty, Length } from 'class-validator';

export class ChangePasswordDto {
    @IsNotEmpty({ message: 'Old password is required' })
    oldPassword: string;

    @IsNotEmpty({ message: 'New password is required' })
    @Length(8, 100, { message: 'Password must be between 8 and 100 characters' })
    newPassword: string;
}
