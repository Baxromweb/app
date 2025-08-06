import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useToast } from '../../hooks/use-toast';

const EditProjectModal = ({ project, isOpen, onClose, onUpdate }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: project?.title || '',
    creator: project?.creator || '',
    creatorEmail: project?.creatorEmail || '',
    fundingGoal: project?.fundingGoal || 0,
    currentRaised: project?.currentRaised || 0,
    status: project?.status || 'Pending',
    category: project?.category || 'Technology',
    description: project?.description || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Update the project with new data
    const updatedProject = {
      ...project,
      ...formData,
      fundingGoal: parseInt(formData.fundingGoal),
      currentRaised: parseInt(formData.currentRaised)
    };
    
    onUpdate(updatedProject);
    
    toast({
      title: "Project Updated",
      description: `${formData.title} has been successfully updated.`,
    });
    
    onClose();
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Project</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Project Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Technology">Technology</SelectItem>
                  <SelectItem value="Design">Design</SelectItem>
                  <SelectItem value="Food">Food</SelectItem>
                  <SelectItem value="Games">Games</SelectItem>
                  <SelectItem value="Art">Art</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="creator">Creator Name</Label>
              <Input
                id="creator"
                value={formData.creator}
                onChange={(e) => handleInputChange('creator', e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="creatorEmail">Creator Email</Label>
              <Input
                id="creatorEmail"
                type="email"
                value={formData.creatorEmail}
                onChange={(e) => handleInputChange('creatorEmail', e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="fundingGoal">Funding Goal ($)</Label>
              <Input
                id="fundingGoal"
                type="number"
                value={formData.fundingGoal}
                onChange={(e) => handleInputChange('fundingGoal', e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="currentRaised">Current Raised ($)</Label>
              <Input
                id="currentRaised"
                type="number"
                value={formData.currentRaised}
                onChange={(e) => handleInputChange('currentRaised', e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={3}
            />
          </div>
          
          <DialogFooter className="flex gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Update Project
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProjectModal;