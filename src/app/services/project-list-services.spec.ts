import { TestBed } from '@angular/core/testing';

import { ProjectListServices } from './project-list-services';

describe('ProjectListServices', () => {
  let service: ProjectListServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProjectListServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
