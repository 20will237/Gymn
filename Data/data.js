// Mock exercise data - in real app, this would come from external API
const mockExercises = [
    {
      id: '1',
      name: 'Push-ups',
      targetMuscle: 'Chest',
      description: 'Start in a plank position with hands shoulder-width apart. Lower your body until chest nearly touches the floor, then push back up.',
      gifUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
    },
    {
      id: '2',
      name: 'Squats',
      targetMuscle: 'Legs',
      description: 'Stand with feet shoulder-width apart. Lower your body by bending knees and pushing hips back as if sitting in a chair.',
      gifUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=300&fit=crop'
    },
    {
      id: '3',
      name: 'Plank',
      targetMuscle: 'Core',
      description: 'Hold a push-up position with forearms on the ground. Keep your body in a straight line from head to heels.',
      gifUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop'
    },
    {
      id: '4',
      name: 'Pull-ups',
      targetMuscle: 'Back',
      description: 'Hang from a pull-up bar with palms facing away. Pull your body up until chin clears the bar, then lower slowly.',
      gifUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop'
    },
    {
      id: '5',
      name: 'Shoulder Press',
      targetMuscle: 'Shoulders',
      description: 'Hold dumbbells at shoulder height. Press weights overhead until arms are fully extended, then lower back down.',
      gifUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop'
    },
    {
      id: '6',
      name: 'Bicep Curls',
      targetMuscle: 'Arms',
      description: 'Stand with dumbbells at your sides. Curl weights up to shoulder level while keeping elbows stationary.',
      gifUrl: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=300&fit=crop'
    },
    {
      id: '7',
      name: 'Lunges',
      targetMuscle: 'Legs',
      description: 'Step forward with one leg, lowering hips until both knees are bent at 90 degrees. Push back to start.',
      gifUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=300&fit=crop'
    },
    {
      id: '8',
      name: 'Jump Rope',
      targetMuscle: 'Cardio',
      description: 'Hold rope handles and jump as rope passes under feet. Maintain a steady rhythm for cardio conditioning.',
      gifUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=300&fit=crop'
    }
  ];
  
  const muscleGroups = ['All Exercises', 'Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core', 'Cardio'];
  