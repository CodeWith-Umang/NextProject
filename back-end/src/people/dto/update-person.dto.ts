import { PartialType } from '@nestjs/swagger';
import { CreatePeopleDto } from './create-person.dto';

export class UpdatePersonDto extends PartialType(CreatePeopleDto) {}
