package AcostaKatia.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import AcostaKatia.backend.domain.Tag;
import AcostaKatia.backend.domain.Task;
import AcostaKatia.backend.dto.TaskDTO;
import AcostaKatia.backend.mapper.TaskMapper;
import AcostaKatia.backend.repository.TagRepository;
import AcostaKatia.backend.repository.TaskRepository;
import jakarta.persistence.EntityNotFoundException;

@Service
public class TaskService {

	@Autowired
	private TaskRepository taskRepository;
	
	@Autowired
	private TagRepository tagRepository;

	@Autowired
	private TaskMapper taskMapper;

	@Transactional(readOnly = true)
	public List<TaskDTO> getAll() {
		List<Task> result = taskRepository.findAll();
		return taskMapper.tasksToTaskDTOs(result);
	}
	
	@Transactional(readOnly = true)
	public List<TaskDTO> findTasksByStatus(Boolean isActive) {
		List<Task> result;
		if (isActive) {
			result = taskRepository.findByIsActiveTrue();
		} else {
			result = taskRepository.findByIsActiveFalse();
		}
		return taskMapper.tasksToTaskDTOs(result);
	}
	
	@Transactional(readOnly = true)
	public List<TaskDTO> getTasksByTagId(Long tagId) {
        List<Task> result = taskRepository.findTasksByTagId(tagId);
        return taskMapper.tasksToTaskDTOs(result);
    }

	@Transactional(readOnly = false)
	public TaskDTO save(TaskDTO taskDTO) {
		Task task = taskMapper.taskDTOToTask(taskDTO);
		task.setActive(true);
		task.setCompleted(false);
		
		task = taskRepository.save(task);
		TaskDTO result = taskMapper.taskToTaskDTO(task);
		return result;
	}

	@Transactional(readOnly = true)
	public TaskDTO findById(Long id) {
		Task task = taskRepository.findTaskById(id);
		TaskDTO result = taskMapper.taskToTaskDTO(task);
		return result;
	}

	@Transactional(readOnly = false)
	public TaskDTO update(Long id, TaskDTO taskDTO) {
		if (!taskRepository.existsById(id)) {
			throw new EntityNotFoundException("Task not found with id: " + id);			
		} else {
			Task task = taskMapper.taskDTOToTask(taskDTO);
			task.setId(id);
			task = taskRepository.save(task);
			TaskDTO result = taskMapper.taskToTaskDTO(task);
			return result;
		}
	}
	
	@Transactional
    public TaskDTO addTagToTask(Long taskId, Long tagId) {        
        if (!taskRepository.existsById(taskId) || !tagRepository.existsById(tagId)) {
			throw new EntityNotFoundException("Task not found with id: " + taskId + "or Tag no found with id : " + tagId);			
		} else {
			Task task = taskRepository.findTaskById(taskId);
	        Tag tag = tagRepository.findTagById(tagId);

	        task.getTags().add(tag);
	        task = taskRepository.save(task);
	        TaskDTO result = taskMapper.taskToTaskDTO(task);
			return result;
		}
    }
	
	@Transactional
    public TaskDTO removeTagFromTask(Long taskId, Long tagId) {
		if (!taskRepository.existsById(taskId) || !tagRepository.existsById(tagId)) {
			throw new EntityNotFoundException("Task not found with id: " + taskId + "or Tag no found with id : " + tagId);			
		} else {
			Task task = taskRepository.findTaskById(taskId);
	        Tag tag = tagRepository.findTagById(tagId);

	        task.getTags().remove(tag);
	        tag.getTasks().remove(task);
	        task = taskRepository.save(task);
	        TaskDTO result = taskMapper.taskToTaskDTO(task);
	        tagRepository.save(tag);
			return result;
		}
    }

	@Transactional(readOnly = false)
	public void delete(Long id) {
		if (!taskRepository.existsById(id)) {
			throw new EntityNotFoundException("Task not found with id: " + id);
		}
		taskRepository.deleteById(id);
	}

}
