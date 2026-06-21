import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Car } from './interface/car.interface';
import { v4 as uuid } from 'uuid';
import { CreateCarDto, UpdateCarDto } from './dto';

@Injectable()
export class CarsService {
  private cars: Car[] = [
    {
      id: uuid(),
      brand: 'Tesla',
      model: 'Tesla Electrico',
    },
    {
      id: uuid(),
      brand: 'Honda',
      model: 'Honda Civic',
    },
    {
      id: uuid(),
      brand: 'Toyota',
      model: 'Toyota Hillux',
    },
    {
      id: uuid(),
      brand: 'Mercedes',
      model: 'Mercedes Benz',
    },
    {
      id: uuid(),
      brand: 'Lamborghini',
      model: 'Lamborghini Aventador',
    },
  ];

  findAll() {
    return this.cars;
  }

  findOneById(id: string) {
    const car = this.cars.find((car) => car.id === id);
    if (!car) {
      throw new NotFoundException(`Car with id ${id} not found`);
    }

    return car;
  }

  create(createCarDto: CreateCarDto) {
    const car: Car = {
      id: uuid(),
      model: createCarDto.model,
      brand: createCarDto.brand,
    };
    this.cars.push(car);
    return car;
  }

  update(id: string, updateCarDto: UpdateCarDto) {
    let carDB = this.findOneById(id);
    if(updateCarDto.id && updateCarDto.id !== id)
      throw new BadRequestException(`Car id is not valid `)

    this.cars = this.cars.map((car) => {
      if (car.id === id) {
        carDB = {
          ...carDB,
          ...updateCarDto,
          id,
        };
        return carDB
      }
      return car
    });

    return carDB;
  }

  delete(id: string) {
    const car = this.findOneById(id)
    this.cars = this.cars.filter(car => car.id !== id);
    return;
  }
}
