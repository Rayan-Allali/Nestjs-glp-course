import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const uri = configService.get<string>('DATA_BASE_URL');
        console.log('Loaded DATA_BASE_URL :', uri);
        return {
          uri,
          dbName: 'nest', 
        };
      },
    }),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}
