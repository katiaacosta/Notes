package AcostaKatia.backend.mapper;

import java.util.List;

import org.mapstruct.Mapper;

import AcostaKatia.backend.domain.Tag;
import AcostaKatia.backend.dto.TagDTO;

@Mapper(componentModel = "spring", uses = {})
public interface TagMapper {

	TagDTO tagToTagDTO(Tag tag);

    List<TagDTO> tagsToTagDTOs(List<Tag> tags);

    Tag tagDTOToTag(TagDTO tagDTO);

    List<Tag> tagDTOsToTags(List<TagDTO> tagDTOs);
}