import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Calendar, DollarSign, Users, Tag } from 'lucide-react';

const ViewProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  const fundingPercentage = Math.round((project.currentRaised / project.fundingGoal) * 100);

  const getStatusBadgeVariant = (status) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'default';
      case 'pending': return 'secondary';
      case 'rejected': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">{project.title}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Project Status and Category */}
          <div className="flex items-center justify-between">
            <Badge variant={getStatusBadgeVariant(project.status)} className="text-sm">
              {project.status}
            </Badge>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Tag className="h-4 w-4" />
              <span>{project.category}</span>
            </div>
          </div>

          <Separator />

          {/* Creator Information */}
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">Creator</h3>
            <div className="space-y-1">
              <p className="text-foreground">{project.creator}</p>
              <p className="text-sm text-muted-foreground">{project.creatorEmail}</p>
            </div>
          </div>

          <Separator />

          {/* Funding Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Funding Details</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  <span>Funding Goal</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  ${project.fundingGoal.toLocaleString()}
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  <span>Amount Raised</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  ${project.currentRaised.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{fundingPercentage}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-3">
                <div 
                  className="bg-primary h-3 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(fundingPercentage, 100)}%` }}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{project.backers} backers</span>
            </div>
          </div>

          <Separator />

          {/* Project Description */}
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">Description</h3>
            <p className="text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          </div>

          <Separator />

          {/* Timeline */}
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">Timeline</h3>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Created on {new Date(project.createdDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewProjectModal;