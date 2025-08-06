package AcostaKatia.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import AcostaKatia.backend.dto.TaskDTO;
import AcostaKatia.backend.service.TaskService;

@RestController
@RequestMapping("/tasks")
public class TaskController {

	@Autowired
	private TaskService taskService;

	@PostMapping("/create")
	public ResponseEntity<TaskDTO> create(@RequestBody TaskDTO taskDTO) {
		TaskDTO result = taskService.save(taskDTO);
		return new ResponseEntity<>(result, HttpStatus.OK);
	}
	
	@GetMapping("/all")
	public ResponseEntity<List<TaskDTO>> getAll() {
		List<TaskDTO> result = taskService.getAll();
		return new ResponseEntity<>(result, HttpStatus.OK);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<TaskDTO> findById(@PathVariable Long id) {
		TaskDTO result = taskService.findById(id);
		if (result == null) {
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		} else {
			return new ResponseEntity<>(result, HttpStatus.OK);
		}
	}
	
	@GetMapping("/findByStatus")
	public ResponseEntity<List<TaskDTO>> getTasks(@RequestParam(required = true) Boolean isActive) {
		 List<TaskDTO> tasks = taskService.findTasksByStatus(isActive);
		return new ResponseEntity<>(tasks, HttpStatus.OK);
	}
	
	@GetMapping("/findByTag/{tagId}")
    public ResponseEntity<List<TaskDTO>> getTasksByTagId(@PathVariable Long tagId) {
        List<TaskDTO> tasks = taskService.getTasksByTagId(tagId);
        return new ResponseEntity<>(tasks, HttpStatus.OK);
    }

	@PutMapping("/update/{id}")
	public ResponseEntity<TaskDTO> update(@PathVariable Long id, @RequestBody TaskDTO taskDTO) {
		TaskDTO result = taskService.update(id, taskDTO);
		return new ResponseEntity<>(result, HttpStatus.OK);
	}
	
	@PutMapping("/{taskId}/addTag/{tagId}")
	public ResponseEntity<TaskDTO> addTagToTask(@PathVariable Long taskId, @PathVariable Long tagId) {
	    TaskDTO updatedTask = taskService.addTagToTask(taskId, tagId);
	    return new ResponseEntity<>(updatedTask, HttpStatus.OK);
	}
	
	@PutMapping("/{taskId}/removeTag/{tagId}")
	public ResponseEntity<TaskDTO> removeTagFromTask(@PathVariable Long taskId, @PathVariable Long tagId) {
	    TaskDTO updatedTask = taskService.removeTagFromTask(taskId, tagId);
	    return new ResponseEntity<>(updatedTask, HttpStatus.OK);
	}

	@DeleteMapping("/delete/{id}")
	public ResponseEntity<Void> delete(@PathVariable Long id) {
		taskService.delete(id);
		return ResponseEntity.noContent().build();
	}
}
