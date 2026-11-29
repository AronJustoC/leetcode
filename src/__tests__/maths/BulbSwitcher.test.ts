import { bulbSwitch } from '../../../ejercicios/1.9-maths/1.9.27-bulb-switcher/solution';

describe('319. Bulb Switcher', () => {
  it('ejemplo 1', () => expect(bulbSwitch(3)).toBe(1));
  it('ejemplo 2', () => expect(bulbSwitch(0)).toBe(0));
  it('ejemplo 3', () => expect(bulbSwitch(1)).toBe(1));
  it('cuadrado perfecto', () => expect(bulbSwitch(16)).toBe(4));
  it('máximo', () => expect(bulbSwitch(1000000000)).toBe(31622));
});
