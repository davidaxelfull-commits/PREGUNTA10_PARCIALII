import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PeliculasModule } from './peliculas/peliculas.module';
import { ActoresModule } from './actores/actores.module';
import { Pelicula } from './peliculas/entities/pelicula.entity';
import { Actor } from './actores/entities/actor.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'gestion_peliculas_actores',
      entities: [Pelicula, Actor],
      synchronize: true,
    }),
    PeliculasModule,
    ActoresModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
