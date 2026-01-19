import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true, versionKey: false })
export class Book extends Document {
    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    author: string;

    @Prop()
    publishedYear: number;

    @Prop({ default: true })
    isAvailable: boolean;
}

export const BookSchema = SchemaFactory.createForClass(Book);