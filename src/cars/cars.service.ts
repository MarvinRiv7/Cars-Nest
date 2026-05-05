import { Injectable } from '@nestjs/common';

@Injectable()
export class CarsService {
  private cars = [
    {
      id: 1,
      brand: 'Tesla',
      model: 'Tesla Electrico',
    },
    {
      id: 2,
      brand: 'Honda',
      model: 'Honda Civic',
    },
    {
      id: 3,
      brand: 'Toyota',
      model: 'Toyota Hillux',
    },
    {
      id: 4,
      brand: 'Mercedes',
      model: 'Mercedes Benz',
    },
    {
      id: 5,
      brand: 'Lamborghini',
      model: 'Lamborghini Aventador',
    },
  ];

  findAll() {
    return this.cars;
  }

  findOneById(id: number) {
    const car = this.cars.find((car) => car.id === id);

    return car;
  }
}
