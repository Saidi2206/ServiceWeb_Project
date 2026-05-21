import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { IncidentsService } from './incidents.service';
import { Incident } from './incident.entity';
import { CreateIncidentInput, UpdateIncidentStatusInput } from './dto/incident.input';

@Resolver(() => Incident)
export class IncidentsResolver {
  constructor(private incidentsService: IncidentsService) {}

  @Mutation(() => Incident)
  createIncident(@Args('input') input: CreateIncidentInput) {
    return this.incidentsService.create(input);
  }

  @Query(() => [Incident])
  incidents() {
    return this.incidentsService.findAll();
  }

  @Query(() => Incident)
  incident(@Args('id', { type: () => Int }) id: number) {
    return this.incidentsService.findOne(id);
  }

  @Mutation(() => Incident)
  updateIncidentStatus(@Args('input') input: UpdateIncidentStatusInput) {
    return this.incidentsService.updateStatus(input);
  }
}