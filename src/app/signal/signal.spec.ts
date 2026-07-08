import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Signal1 } from './signal';

describe('Signal', () => {
  let component: Signal1;
  let fixture: ComponentFixture<Signal1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Signal1],
    }).compileComponents();

    fixture = TestBed.createComponent(Signal1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize x with 10', () => {
    expect(component.x()).toBe(10);
  });

  it('should initialize y with 20', () => {
    expect(component.y()).toBe(20);
  });

  it('should calculate initial sum', () => {
    expect(component.sum()).toBe(30);
  });

  it('should increase x', () => {
    component.increaseX();

    expect(component.x()).toBe(11);
    expect(component.sum()).toBe(31);
  });

  it('should decrease x', () => {
    component.decreaseX();

    expect(component.x()).toBe(9);
    expect(component.sum()).toBe(29);
  });

  it('should increase y', () => {
    component.increaseY();

    expect(component.y()).toBe(21);
    expect(component.sum()).toBe(31);
  });

  it('should decrease y', () => {
    component.decreaseY();

    expect(component.y()).toBe(19);
    expect(component.sum()).toBe(29);
  });

  it('should reset values', () => {

    component.increaseX();
    component.increaseY();

    component.reset();

    expect(component.x()).toBe(10);
    expect(component.y()).toBe(20);
    expect(component.sum()).toBe(30);

  });
});
